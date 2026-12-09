import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import {profile} from "./data";
export const metadata: Metadata={title:{default:"Parth Sharma | Developer Portfolio",template:"%s | Parth Sharma"},description:"IIT Madras student building software, open-source tools and educational platforms.",openGraph:{title:"Parth Sharma",description:"Software, data and community projects",type:"website"}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><header><nav className="wrap nav" aria-label="Main navigation"><Link className="brand" href="/">Parth Sharma<span>.</span></Link><div className="navlinks"><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/achievements">Achievements</Link><Link href="/community">Community</Link><Link href="/contact">Contact</Link></div></nav></header><main id="main" className="wrap">{children}</main><footer className="wrap footer"><span>© {new Date().getFullYear()} Parth Sharma</span><div>{profile.links.map(l=><a key={l.label} href={l.url}>{l.label}</a>)}</div></footer></body></html>}
