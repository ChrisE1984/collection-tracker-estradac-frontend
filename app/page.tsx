"use client"
import { getComics } from "@/dataservices/dataservices";
import { Comics } from "@/lib/types";
import { useEffect, useState } from "react";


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
      <ul>
        {comics.map((comic) =>
        <li key={comic.id} className="flex justify-between border-t border-gray-200 py-4">
          <strong>{comic.character}</strong>
          <span>{comic.title}, issue #{comic.issue}. Graded: {String(comic.isGraded)}.</span>
        </li>
        )}
      </ul>
    </main>
  );
}
