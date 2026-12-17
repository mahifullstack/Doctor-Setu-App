import dns from 'dns';
import mongoose, { Mongoose } from 'mongoose';

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.mongooseCache ?? {
  conn: null,
  promise: null,
};

globalThis.mongooseCache = cached;

function extractSafeHost(uri: string): string {
  try {
    const withoutProto = uri.replace(/^mongodb(\+srv)?:\/\//, '');
    const afterAuth = withoutProto.includes('@')
      ? withoutProto.split('@')[1]
      : withoutProto;
    return afterAuth.split('/')[0] || 'unknown-host';
  } catch {
    return 'unknown-host';
  }
}

function ensureReliableSrvDns(mongoUri: string, forcePublicDns = false) {
  if (!mongoUri.startsWith('mongodb+srv://')) return;
  try {
    const currentServers = dns.getServers();
    const hasPublicDns =
      currentServers.includes('8.8.8.8') || currentServers.includes('1.1.1.1');
    const onlyLoopback =
      currentServers.length === 0 ||
      currentServers.every((s) => s === '127.0.0.1' || s === '::1');

    if (forcePublicDns || (!hasPublicDns && (onlyLoopback || process.platform === 'win32'))) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  } catch {
    // Ignore if DNS server override is restricted in edge/sandboxed runtimes
  }
}

/**
 * Connect to MongoDB using Mongoose with connection caching across
 * Next.js hot reloads and serverless invocations.
 */
export async function connectDB(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined in environment variables (.env.local)');
  }

  ensureReliableSrvDns(mongoUri);

  if (!cached.promise) {
    const safeHost = extractSafeHost(mongoUri);
    const connectOpts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000,
    };

    cached.promise = mongoose
      .connect(mongoUri, connectOpts)
      .catch(async (firstError: unknown) => {
        const firstMsg =
          firstError instanceof Error ? firstError.message : String(firstError);
        if (firstMsg.includes('querySrv') && mongoUri.startsWith('mongodb+srv://')) {
          ensureReliableSrvDns(mongoUri, true);
          return mongoose.connect(mongoUri, connectOpts);
        }
        throw firstError;
      })
      .catch((error: unknown) => {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error(
          `[MongoDB] Connection failed for host "${safeHost}": ${errMsg}`
        );
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
