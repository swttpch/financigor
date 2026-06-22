"use server";

import { createAccountUseCase } from "@/core/account/infrastructure/account.container";

export async function createAccountAction(prevState: any, formData: FormData) {
  const slug = formData.get("slug") as string;
  const desc = formData.get("desc") as string | undefined;

  try {
    const newAccount = await createAccountUseCase.execute({
      slug,
      desc,
    });
    return { success: true, data: newAccount };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
