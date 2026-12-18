 "use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader,CardTitle} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { deleteComics, updateComics } from "@/dataservices/dataservices";
import { useState } from "react";


type ComicsCardProps = {
    id: number;
    character: string;
    title: string;
    issue: number;
    isGraded: boolean;
    onDeleted?: (id: number) => void;
};

export function ComicsCard({
  id,
  character,
  title,
  issue,
  isGraded,
  onDeleted,
}: ComicsCardProps) {
  const [graded, setGraded] = useState(isGraded);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const toggleGraded = async () => {
    const nextGraded = !graded;
    setIsUpdating(true);
    setActionError("");

    try {
      await updateComics(id, {
        character,
        title,
        issue,
        isGraded: nextGraded,
      });
      setGraded(nextGraded);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Failed to update comic"
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deleteComics(id);
      onDeleted?.(id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="p-3 m-4 bg-white rounded-sm shadow-2xl border-none">
      <CardHeader>
        <CardTitle>{character}</CardTitle>
        <CardDescription className="text-zinc-900">{title}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Issue #{issue}</p>
        <p>{graded ? "Graded" : "Ungraded"}</p>
      </CardContent>
      <CardFooter className="bg-white">
        <div className="grid w-full grid-cols-2 gap-2">
          {actionError && (
            <p role="alert" className="col-span-2 wrap-break-word text-sm text-destructive">
              {actionError}
            </p>
          )}
          <Button
            className="h-[44px] w-full min-w-0 px-1 text-xs whitespace-normal"
            variant="outline"
            type="button"
            disabled={isUpdating || isDeleting}
            onClick={toggleGraded}
          >
            {graded ? "Mark Ungraded" : "Mark Graded"}
          </Button>
          <Button
            className="h-[44px] w-full min-w-0 px-1 text-xs whitespace-normal"
            variant="destructive"
            type="button"
            disabled={isUpdating || isDeleting}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}