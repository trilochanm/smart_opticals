import {ContentPage} from "../components"; import {pages} from "../content"; import type {Metadata} from "next";
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params; const p=pages[slug];return {title:p?.seo?.title||`${p?.title||slug} | Smart Opticals`,description:p?.seo?.description||p?.intro, alternates:{canonical:`https://www.smartopticals.ca/${slug}/`},openGraph:{title:p?.seo?.title||p?.title,description:p?.seo?.description||p?.intro}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <ContentPage slug={slug}/>}
