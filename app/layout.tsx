import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import {profile} from "./data";
export const metadata: Metadata={title:{default:"Parth Sharma | Developer Portfolio",template:"%s | Parth Sharma"},description:"IIT Madras student building software, open-source tools and educational platforms.",metadataBase:new URL("https://datasage-parth.github.io/Portfolio/"),openGraph:{title:"Parth Sharma",description:"Software, data and community projects",type:"website",images:[{url:"https://datasage-parth.github.io/Portfolio/assets/og.png",width:1200,height:630,alt:"Parth Sharma — Developer portfolio"}]},twitter:{card:"summary_large_image",images:["https://datasage-parth.github.io/Portfolio/assets/og.png"]}};
import NavLinks from "./nav";
import OceanAmbient from "./ocean-ambient";
import NavbarWater from "./navbar-water";
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><OceanAmbient/><a className="skip" href="#main">Skip to content</a><header className="ocean-header"><NavbarWater/><nav className="wrap nav" aria-label="Main navigation"><Link className="brand" href="/"><span className="brandmark" aria-hidden="true">≈</span>Parth Sharma<span className="brandend">.</span></Link><NavLinks/></nav></header><main id="main">{children}</main><footer className="wrap footer"><span>© {new Date().getFullYear()} Parth Sharma</span><div>{profile.links.map(l=><a key={l.label} href={l.url}>{l.label}</a>)}</div></footer></body></html>}
