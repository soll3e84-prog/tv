import type {NextConfig} from 'next';
const config:NextConfig={images:{remotePatterns:[{protocol:'https',hostname:'image.tmdb.org'},{protocol:'https',hostname:'s4.anilist.co'},{protocol:'https',hostname:'s3.anilist.co'}]},experimental:{optimizePackageImports:['lucide-react','recharts']}};
export default config;