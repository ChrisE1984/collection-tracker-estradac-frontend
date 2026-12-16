import { Comics, newComic } from "@/lib/types"

const baseURL = "https://estradaccollectionapi-hnahcadcfmfxb6d2.westus3-01.azurewebsites.net/api/comics"

export const getComics = async (): Promise<Comics[]> => {
    const response =await fetch(baseURL);
    if(!response.ok){
        throw new Error("Failed to get comics")
    }

    const data: Comics[] = await response.json();
    return data;
    
}

export const addComics = async (newComic: newComic): Promise<Comics> => {
    const response = await fetch(`${baseURL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newComic),
    });

    if (!response.ok) {
        throw new Error("Failed to add comic");
    }

    const data: Comics = await response.json();
    return data;
}

export const updateComics = async (id: number, updatedComic: newComic): Promise<void> => {
    const response = await fetch(`${baseURL}/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedComic),
    });

    if (!response.ok) {
        const details = await response.text();
        throw new Error(
            `Failed to update comic (${response.status})${details ? `: ${details}` : ""}`
        );
    }
}

export const deleteComics = async (id: number): Promise<void> => {
    const response = await fetch(`${baseURL}/delete/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete comic");
    }
}