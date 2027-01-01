import NavBar from "../components/NavBar"
import imgUrl from "../assets/pricing-grad.jpg"
import { Link } from "react-router"

function PricingView() {
    return (
        <div className="[--header:76px] pt-(--header)">
            <NavBar />
            <main className="mx-auto max-w-4xl px-5 py-10 text-center sm:px-8 sm:py-16">
                <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl lg:text-6xl">
                    Grad Photo Pricing Guide
                </h1>
                <p className="mt-4 text-base text-balance text-[#546e87] sm:text-xl">
                    Have questions? Email{" "}
                    <a
                        href="mailto:angpiano@umich.edu"
                        className="font-medium text-[#012b55] underline underline-offset-4 hover:text-[#546e87]"
                    >
                        angpiano@umich.edu
                    </a>
                </p>
                <a
                    href={imgUrl}
                    className="group mt-8 block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 sm:mt-12"
                >
                    <img
                        src={imgUrl}
                        width="1545"
                        height="1999"
                        alt="Graduation photo pricing for mini, basic, group basic, and premium sessions, plus add-ons"
                        className="h-auto w-full rounded-xl shadow-sm ring-1 ring-[#012b55]/10"
                    />
                    <span className="mt-6 inline-block rounded-full bg-[#012b55] px-7 py-3 font-bold text-white group-hover:bg-[#012b55]/80">
                        <Link to="/works">Works</Link>
                    </span>
                </a>
            </main>
        </div>
    )
}

export default PricingView
