import "./style.css";
import "./reference-overrides.css";
import "./reference-fine-tune.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Optical Store Mississauga | Experienced Optometrist in Mississauga", description: "Smart Opticals offers comprehensive eye exams, stylish eyewear, contact lenses and professional eye care services in Mississauga.", keywords:["optical store Mississauga","optometrist Mississauga","eye exams","eyewear","contact lenses"], metadataBase: new URL("https://www.smartopticals.ca"), alternates:{canonical:"/"}, openGraph:{type:"website",siteName:"Smart Opticals",title:"Optical Store Mississauga | Experienced Optometrist in Mississauga",description:"Smart Opticals offers comprehensive eye exams, stylish eyewear and professional eye care in Mississauga."}, robots:{index:true,follow:true} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en-CA"><body>{children}</body></html> }
