import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import {profile} from "./data";
const site="https://parthsharma.is-a.dev/";
const shareTitle="Hey, sailor! Let’s dive into my portfolio.";
const shareDescription="Explore Parth Sharma’s little corner of the ocean — software, open-source projects and stories from IIT Madras.";
const shareImage=site+"assets/og-ocean-v1.png";
export const metadata: Metadata={
 title:{default:"Parth Sharma | Developer Portfolio",template:"%s | Parth Sharma"},
 description:"IIT Madras student building software, open-source tools and educational platforms.",
 metadataBase:new URL(site),
 icons:{icon:[{url:"/assets/wave-logo.png",type:"image/png",sizes:"96x96"}],apple:[{url:"/assets/wave-logo.png",sizes:"96x96",type:"image/png"}]},
 openGraph:{title:shareTitle,description:shareDescription,type:"website",url:site,siteName:"Parth Sharma",images:[{url:shareImage,width:1200,height:630,alt:"A moonlit ocean with a lighthouse and sailboat. Hey, sailor! Let’s dive into my portfolio. Parth Sharma."}]},
 twitter:{card:"summary_large_image",title:shareTitle,description:shareDescription,images:[{url:shareImage,alt:"Parth Sharma’s moonlit ocean portfolio"}]}
};
import NavLinks from "./nav";
import OceanAmbient from "./ocean-ambient";
import NavbarWater from "./navbar-water";
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><OceanAmbient/><a className="skip" href="#main">Skip to content</a><header className="ocean-header"><NavbarWater/><nav className="wrap nav" aria-label="Main navigation"><Link className="brand" href="/"><Image className="brandmark" src="/assets/wave-logo.png" alt="" width={28} height={28} unoptimized priority/>Parth Sharma<span className="brandend">.</span></Link><NavLinks/></nav></header><main id="main">{children}</main><footer className="wrap footer"><span>© {new Date().getFullYear()} Parth Sharma</span><div>{profile.links.map(l=><a key={l.label} href={l.url}>{l.label}</a>)}</div></footer></body></html>}
