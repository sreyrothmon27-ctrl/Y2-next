import Image from "next/image";

export default function NotFound(){
  return (
    <Image
     src={'/asset/not found.jpg'}
     alt="not-found"
     width={900}
     height={900}
     className="block mx-auto"
    />
  )
}