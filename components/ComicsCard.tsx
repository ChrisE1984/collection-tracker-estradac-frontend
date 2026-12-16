 "use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { deleteComics, updateComics } from "@/dataservices/dataservices";
import { useState } from "react";
import { useRouter } from 'next/navigation';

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
    <Card className="p-3 m-4 bg-linear-to-r  from-orange-500 to-teal-500 rounded-sm border-zinc-900 border-2">
      <CardHeader>
        <CardTitle>{character}</CardTitle>
        <CardDescription className="text-zinc-900">{title}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Issue #{issue}</p>
        <p>{graded ? "Graded" : "Ungraded"}</p>
      </CardContent>
      <CardFooter className="gap-2 bg-linear-to-r  from-orange-500 to-teal-500">
        <Button className="inline-flex h-[44px] w-[125px] shrink-0 items-center justify-center rounded-lg"
          variant="outline"
          type="button"
          disabled={isUpdating || isDeleting}
          onClick={toggleGraded}
        >
          {graded ? "Mark Ungraded" : "Mark Graded"}
        </Button>
        {actionError && (
          <p role="alert" className="text-sm text-destructive">
            {actionError}
          </p>
        )}
        <Button className="inline-flex h-[44px] w-[125px] shrink-0 items-center justify-center rounded-lg"
          variant="destructive"
          type="button"
          disabled={isUpdating || isDeleting}
          onClick={handleDelete}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}