/** Page title block for the Nomwheel pages (Gumball): the counterpart of PageHeader. */
export default function NomwheelHeader({
    eyebrow,
    title,
    subtitle,
}: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
}) {
    return (
        <div className='pt-32 pb-10 px-6'>
            <div className='max-w-3xl mx-auto text-center'>
                {eyebrow && (
                    <p className='text-nw-coral-ink text-xs font-extrabold uppercase tracking-widest mb-3'>
                        {eyebrow}
                    </p>
                )}
                <h1 className='font-extrabold text-4xl md:text-6xl text-nw-ink tracking-tight leading-[1.05] mb-4'>
                    {title}
                </h1>
                {subtitle && (
                    <p className='text-nw-muted text-base md:text-lg font-medium leading-relaxed max-w-xl mx-auto'>
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
