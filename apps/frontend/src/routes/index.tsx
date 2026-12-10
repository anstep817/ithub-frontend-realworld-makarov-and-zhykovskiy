import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import apiClient from "#/api/client";
import * as types from "@repo/contract";

export const Route = createFileRoute("/")({

  // validateSearch: (search: Record<string, unknown>): types.UserSearch => ({
  //   username: (search?.username as string) || undefined,
  // }),
  component: Home,
});

// TODO: добавлять фильтрацию в адрес

interface BaseRecordLinkProps extends React.TableHTMLAttributes<HTMLTableRowElement> {}

function Home() {
  const { user } = Route.useRouteContext();
  // const q = Route.useSearch();

  const { data, error, isPending } = useQuery<types.MultipleArticlesResponse>({
    queryFn: apiClient.articles.all,
    queryKey: ['article', 'all']
  })

  const { data: tagsData, error: tagsError, isPending: tagsPending } = useQuery<types.TagsResponse>({
    queryFn: apiClient.tags.all,
    queryKey: ['tag', 'all']
  })
  
  // const [search, setSearch] = useState<string | null>(q.username ?? null)

  if (error) {
    return (
      <div className="p-8">
        <h1 className="text-4xl font-bold">FastAPI Integration</h1>
        <p>Ошибка</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <nav>
        <span>{user?.username}</span>
      </nav>

      <h1 className="text-4xl font-bold">FastAPI Integration</h1>

      {/* <input
        className="border"
        type="text"
        name="search"
        placeholder='Поиск...'
        value={search ?? ""}
        onChange={e => setSearch(e.target.value)}
      /> */}

      {tagsPending ? (
        <div className="p-8">
          <p>Загрузка...</p>
        </div>
      ) : (
        <div>
          {tagsData?.tags?.map((tag) => <a href="#" key={tag}>{tag}</a>)}
        </div>
      )}

      {articlesPending ? (
        <div className="p-8">
          <p>Загрузка...</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <td>ID</td>
              <td>Курс</td>
              <td>Создан</td>
              {/* <td>Пользователь</td> */}
            </tr>
          </thead>
          <tbody>
            {!articlesData?.articles?.length ? (
              <tr>
                <td colSpan={3}>Записей пока нет</td>
              </tr>
            ) : (
              data.articles.map(({ slug, title }) => (
                <tr>
                  <td>{slug}</td>
                  <td>{title}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
