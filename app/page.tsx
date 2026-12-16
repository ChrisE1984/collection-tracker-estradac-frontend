"use client"
import { getComics } from "@/dataservices/dataservices";
import { Comics } from "@/lib/types";
import { useEffect, useState } from "react";
import { ComicsCard } from "@/components/ComicsCard";


export default function Home() {
const [comics, setComics] = useState<Comics []> ([])
const [message, setMessage] = useState("")

const loadComics = async ():Promise<void> =>{
  try {
    const data = await getComics();
    setComics(data);
    setMessage(data.length === 0 ? "No comics found." : "")
  } catch (error) {
    console.error("Couldn't load comics, check the console.")
    setMessage("Couldn't load comics. Check the console.")
  }
}

useEffect(() => {
  loadComics();
}, [])

  return (
    <main className="mx-auto max-w-2xl p-8">
      {message !== "" && <p>{message}</p>}
      {comics.map((comic) => (
        <ComicsCard
          key={comic.id}
          id={comic.id}
          character={comic.character}
          title={comic.title}
          issue={comic.issue}
          isGraded={comic.isGraded}
          onDeleted={(id) =>
            setComics((current) => current.filter((item) => item.id !== id))
          }
        />
      ))}
    </main>
  );
}
