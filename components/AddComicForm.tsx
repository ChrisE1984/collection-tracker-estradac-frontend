"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { addComics } from "@/dataservices/dataservices"
import type { newComic } from "@/lib/types"

export function AddComicForm() {
  const [isSaving, setIsSaving] = React.useState(false)
  const formRef = React.useRef<HTMLFormElement>(null)

  React.useEffect(() => {
    const resetForm = () => formRef.current?.reset()

    resetForm()
    window.addEventListener("pageshow", resetForm)

    return () => window.removeEventListener("pageshow", resetForm)
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const comic: newComic = {
      character: String(formData.get("character") ?? "").trim(),
      title: String(formData.get("title") ?? "").trim(),
      issue: Number(formData.get("issue")),
      isGraded: formData.get("isGraded") === "true",
    }

    setIsSaving(true)
    try {
      await addComics(comic)
      form.reset()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6">
      <FieldSet>
        <FieldLegend></FieldLegend>
        <FieldDescription>Add a comic to your collection.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="character">Character</FieldLabel>
            <Input
              id="character"
              name="character"
              placeholder="Main Character Name"
              required
            />
            <FieldError />
          </Field>
          <Field>
            <FieldLabel htmlFor="title">Title</FieldLabel>
            <Input
              id="title"
              name="title"
              placeholder="Comic Title (i.e. The Amazing Spider-Man)"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="issue">Issue Number</FieldLabel>
            <Input
              id="issue"
              name="issue"
              placeholder="Issue Number (i.e. 300)"
              required
            />
          </Field>

          <FieldSeparator />

          <FieldSet>
            <FieldLegend>Grading</FieldLegend>
            <FieldDescription>Is the issue graded?</FieldDescription>
            <RadioGroup name="isGraded" defaultValue="true" className="flex gap-6">
              <Field orientation="horizontal" className="w-auto">
                <RadioGroupItem value="true" id="isGraded-true" />
                <FieldLabel htmlFor="isGraded-true" className="font-normal">
                  Yes
                </FieldLabel>
              </Field>
              <Field orientation="horizontal" className="w-auto">
                <RadioGroupItem value="false" id="isGraded-false" />
                <FieldLabel htmlFor="isGraded-false" className="font-normal">
                  No
                </FieldLabel>
              </Field>
            </RadioGroup>
          </FieldSet>
        </FieldGroup>
      </FieldSet>

      <Button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : "Add Comic"}
      </Button>
    </form>
  )
}
