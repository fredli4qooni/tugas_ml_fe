import { useFetch } from "@hooks/useFetch";
import { Tabs } from "@common/Tabs";

interface Post {
  id: number;
  title: string;
  body: string;
}

export function HomePage() {
  const { data: posts, loading, error } = useFetch<Post[]>(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );

  const tabs = [
    {
      label: "Tab 1",
      content: loading
        ? <p>Loading...</p>
        : error
        ? <p className="text-red-500">{error}</p>
        : (
          <ul className="list-disc pl-6 space-y-2">
            {posts?.map((post) => (
              <li key={post.id}>
                <strong>{post.title}</strong>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        ),
    },
    {
      label: "Tab 2",
      content: <p>Konten statis Tab 2</p>,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">🏠 Home Page</h2>
      <Tabs tabs={tabs} />
    </div>
  );
}
