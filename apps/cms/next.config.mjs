import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig = { output: "standalone", devIndicators: false };
export default withPayload(nextConfig);
