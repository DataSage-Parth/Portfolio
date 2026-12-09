import type {NextConfig} from "next";
const basePath=process.env.GITHUB_ACTIONS==="true"?"/Portfolio":"";
const config:NextConfig={output:"export",trailingSlash:true,basePath,env:{NEXT_PUBLIC_BASE_PATH:basePath}};
export default config;
