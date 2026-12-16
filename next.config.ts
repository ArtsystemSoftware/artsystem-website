import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const documentosDir = process.env.DOCUMENTOS_DIR;

const nextConfig: NextConfig = {
  outputFileTracingIncludes: documentosDir
    ? { "/area-do-cliente/documentos/**/*": [`./${documentosDir}/**/*`] }
    : undefined,
};

export default nextConfig;
