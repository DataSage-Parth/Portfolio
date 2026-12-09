import type {NextConfig} from "next";
const config:NextConfig={output:"export",trailingSlash:true,basePath:process.env.GITHUB_ACTIONS==="true"?"/Portfolio":""};
export default config;
