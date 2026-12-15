"use server";

import { revalidatePath } from "next/cache";
import {
  toggleCardItemSelected,
  togglePhotoItemSelected,
  toggleVideoReferenceItemSelected,
  toggleSceneRecorded,
  toggleShotListItemDone,
  toggleVisualReferenceSelected,
} from "@/lib/guides";
import { createCardIfVideoRecorded } from "@/lib/backlog";

export async function toggleSceneRecordedAction(formData: FormData) {
  const id = String(formData.get("id"));
  const slug = String(formData.get("slug"));
  const recorded = String(formData.get("recorded")) === "true";
  await toggleSceneRecorded(id, recorded);
  if (recorded) {
    // A cena já foi salva; se o card falhar, a marcação não pode se perder.
    try {
      await createCardIfVideoRecorded(id);
      revalidatePath("/admin/entregas");
    } catch (error) {
      console.error("Falha ao criar card do roteiro gravado", error);
    }
  }
  revalidatePath(`/guia/${slug}`);
}

export async function toggleVisualReferenceSelectedAction(
  slug: string,
  id: string,
  selected: boolean
) {
  await toggleVisualReferenceSelected(id, selected);
  revalidatePath(`/guia/${slug}`);
}

export async function togglePhotoItemSelectedAction(
  slug: string,
  id: string,
  selected: boolean
) {
  await togglePhotoItemSelected(id, selected);
  revalidatePath(`/guia/${slug}`);
}

export async function toggleCardItemSelectedAction(
  slug: string,
  id: string,
  selected: boolean
) {
  await toggleCardItemSelected(id, selected);
  revalidatePath(`/guia/${slug}`);
}

export async function toggleVideoReferenceItemSelectedAction(
  slug: string,
  id: string,
  selected: boolean
) {
  await toggleVideoReferenceItemSelected(id, selected);
  revalidatePath(`/guia/${slug}`);
}

export async function toggleShotListItemDoneAction(formData: FormData) {
  const id = String(formData.get("id"));
  const slug = String(formData.get("slug"));
  await toggleShotListItemDone(id, String(formData.get("done")) === "true");
  revalidatePath(`/guia/${slug}`);
}
