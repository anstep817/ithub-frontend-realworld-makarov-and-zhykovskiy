import type { SubmitEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import apiClient from "#/api/client";
import useMutation from "#/hooks/use-mutation";
import * as types from "#/types";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const { setAccessToken } = Route.useRouteContext();
  const navigate = Route.useNavigate();

  const { error, isLoading, mutate } = useMutation<
    types.LoginResultData,
    types.LoginMutationParams
  >({
    mutationFn: apiClient.auth.login,
    onSuccess: (result) => {
      setAccessToken(result.data.access_token);
      navigate({ to: "/" });
    },
  });

  return isPending ? (
    <p>Загрузка...</p>
  ) : (
    <form method="post" onSubmit={handleSubmit(data => { mutate(data) })}>
      {error ? <p>Ошибка: {error.detail?.at(0)?.msg ?? ""}</p> : null}

      <input type="email" placeholder="Email" {...register('email')} />
      <p>{formState.errors.email?.message ?? ""}</p>

      <input type="password" placeholder="Пароль" {...register('password')} />
      <p>{formState.errors.password?.message ?? ""}</p>

      <button type="submit">Войти</button>
    </form>
  );
}
