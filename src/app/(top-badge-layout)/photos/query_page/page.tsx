'use client'

import fetchPhotos from "@/utils/fetchPhotos"
import { Metadata } from "next"
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { delay } from "@/utils/delay";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Photo } from "@/@types/type";


// useSuspenseQuery v5
// useQuery({suspense:true}) v4

function Page() {

  // useInfinityQuery
  // const {data, isPending, isError, error} = useQuery<Photo[]>({
  const { data } = useSuspenseQuery<Photo[]>({
    queryKey: ['photos'],
    queryFn: () => fetchPhotos(),
  })


  // if(isPending){
  //   return (
  //     <ul className="grid grid-cols-2 gap-4 p-4">
  //       { Array.from({length:8}).map((_,i)=>(
  //           <li key={i} className="h-40 bg-gray-500 animate-pulse rounded"></li>
  //         )) }
  //     </ul>
  //   )
  // }

  // if(!data){
  //   return (
  //     <p>🚨 에러 발생 비상! 🚨</p>
  //   )
  // }


  // 클라이언트 컴포넌트에서는 notFound() 사용 x
  if(!data) return <p>데이터 없음...</p>



  return (
    <div>
      <ul className="grid grid-cols-2 gap-4 p-4">
        {
          data.map(({id, download_url, author, width})=>(
            <li key={id} className="mb-4">
              <Link href={`photos/query_page/${id}`}>
                <Image 
                  src={download_url} 
                  alt={author} 
                  width={300}
                  height={300}
                  style={{height:'100%'}}
                  priority={width > 4000}
                />
              </Link>
              <span>작가 : {author} </span>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default Page