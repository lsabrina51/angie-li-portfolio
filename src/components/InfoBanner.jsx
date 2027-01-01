function InfoBanner({ albumTitle, note }) {
    return (
        <header className="mx-auto max-w-[700px] px-5 pt-[29px] text-center text-[#012b55] sm:pt-[34px] md:pt-20">
            <h1 className="pb-[34px] text-base leading-[29px] font-bold text-balance sm:pb-[38px] sm:text-[19px] sm:leading-[34px] md:pb-[70px] md:text-[28px] md:leading-[50px]">
                {albumTitle}
            </h1>
            {note && <p className="pb-2.5 text-base leading-[22px] text-pretty">{note}</p>}
        </header>
    )
}

export default InfoBanner
