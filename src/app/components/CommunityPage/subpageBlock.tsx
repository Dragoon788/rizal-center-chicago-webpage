import Image from 'next/image'

interface SubpageBlockProps {
    title: string;
    description: string;
    imgSrc: string;
}

export default function SubpageBlock( { title, description, imgSrc } : SubpageBlockProps){
    
    return(
        <div className="w-full h-[200px]">
            <Image src={imgSrc} alt={imgSrc} fill={true} style={{ objectFit: 'cover' }} className="opacity-50"/>
            <div className="opacity-100 w-full flex flex-col justify-center items-center">
                <h3 className="text-2xl">
                    {title}
                </h3>
                <p className="text-lg">
                    {description}
                </p>
            </div>
        </div>
    );
}