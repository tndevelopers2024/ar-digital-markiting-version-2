"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { endSession, requireEditor, signIn } from "@/lib/cms/auth";
import type { Article } from "@/lib/cms/article";
import {
  deleteArticle,
  saveArticle,
  type DeleteResult,
  type SaveMode,
  type SaveResult,
} from "@/lib/cms/posts";

export async function login(_previous: string, form: FormData) {
  const error = await signIn(
    String(form.get("email") ?? ""),
    String(form.get("password") ?? ""),
  );
  if (error) return error;
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/admin/login");
}
export async function savePost(
  id: string | null,
  version: number,
  data: Article,
  mode: SaveMode,
): Promise<SaveResult> {
  await requireEditor();
  if (!["draft", "publish", "unpublish"].includes(mode))
    return { error: "Choose a valid action." };
  try {
    const result = await saveArticle(id, version, data, mode);
    if ("id" in result) revalidatePath("/", "layout");
    return result;
  } catch (error) {
    console.error("Saving a blog post failed:", error);
    return { error: "Could not save. Your edits are still here. Try again." };
  }
}
export async function deletePost(
  id: string,
  version: number,
): Promise<DeleteResult> {
  await requireEditor();
  if (
    typeof id !== "string" ||
    !id ||
    id.length > 200 ||
    !Number.isInteger(version) ||
    version < 0
  )
    return { error: "Choose a valid post." };
  try {
    const result = await deleteArticle(id, version);
    if ("deleted" in result) revalidatePath("/", "layout");
    return result;
  } catch (error) {
    console.error("Deleting a blog post failed:", error);
    return { error: "Could not delete the post. Try again." };
  }
}
