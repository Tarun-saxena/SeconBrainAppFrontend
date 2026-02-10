import { useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Card } from "../components/card";
import { CreateContentModal } from "../components/createContentModal";
import { YoutubeIcon } from "../icons/youtube";
import { XIcon } from "../icons/x";
import { LinkIcon } from "../icons/link";
import { Button } from "../components/button";
import { useNavigate } from "react-router-dom";
import { DocumentIcon } from "../icons/document";
import { PlusIcon } from "../icons/plus";

const VITE_API_URL = import.meta.env.VITE_API_URL;
type ContentItem = {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  type: string;
  link?: string;
  createdAt?: string;
};

function getItemId(item: ContentItem) {
  return item._id ?? item.id ?? "";
}

function getIconForType(type: string) {
  switch (type) {
    case "tweet":
      return <XIcon size="lg" />;
    case "video":
      return <YoutubeIcon size="lg" />;
    case "article":
      return <DocumentIcon size="lg" />;
    case "link":
      return <LinkIcon size="lg" />;
    default:
      return <DocumentIcon size="lg" />;
  }
}

export default function Home() {
  const [content, setContents] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "tweet" | "video" | "article" | "link" | "image">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/signin");
  }

  async function addContent() {
    setIsModalOpen(true);
  }

  async function deleteContent(id: string) {
    if (!id) return;
    try {
      const res = await fetch(`${VITE_API_URL}/api/v1/content/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")} `,
        },
      });
      if (res.ok) {
        setContents((prev) => prev.filter((item) => getItemId(item) !== id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch(`${VITE_API_URL}/api/v1/content`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")} `,
          },
        });
        const data = await res.json();
        setContents(data.content);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, []);

  const sidebarItems = [
    {
      label: "All",
      icon: <PlusIcon size="lg" />,
      onClick: () => setFilter("all"),
    },
    {
      label: "Tweets",
      icon: <XIcon size="lg" />,
      onClick: () => setFilter("tweet"),
    },
    {
      label: "Videos",
      icon: <YoutubeIcon size="lg" />,
      onClick: () => setFilter("video"),
    },
    {
      label: "Article",
      icon: <DocumentIcon size="lg" />,
      onClick: () => setFilter("article"),
    },
    {
      label: "Links",
      icon: <LinkIcon size="lg" />,
      onClick: () => setFilter("link"),
    },
  ];

  const filteredContent =
    filter === "all" ? content : content.filter((item) => item.type === filter);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="flex h-screen overflow-hidden">
        <Sidebar items={sidebarItems} />

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold">Your Second Brain</h1>
                <p className="text-sm text-neutral-500">
                  Quick place to save links, notes, and videos.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  text="Logout"
                  onClick={handleLogout}
                  size="sm"
                  variant="secondary"
                />
                <Button
                  text="Add content"
                  onClick={addContent}
                  size="sm"
                  variant="primary"
                  icon={<PlusIcon size="md" />}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {loading && (
                <div className="col-span-full flex items-center justify-center py-10">
                  <p className="text-neutral-500">Loading your content…</p>
                </div>
              )}

              {!loading && filteredContent.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-10 text-center">
                  <p className="text-neutral-600 mb-1">
                    {filter === "all" ? "No content yet" : `No ${filter}s saved`}
                  </p>
                  <p className="text-neutral-400 text-sm">
                    Use the “Add content” button to save something.
                  </p>
                </div>
              )}

              {!loading &&
                filteredContent.map((item) => {
                  const id = getItemId(item);
                  return (
                    <Card
                      key={id}
                      title={item.title}
                      description={item.description}
                      type={item.type}
                      date={item.createdAt ? new Date(item.createdAt) : new Date()}
                      link={item.link}
                      icon={getIconForType(item.type)}
                      onDelete={() => deleteContent(id)}
                    />
                  );
                })}
            </div>

            <CreateContentModal
              open={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onContentAdded={(newContent: unknown) => {
                setContents((prev) => [newContent as ContentItem, ...prev]);
                setIsModalOpen(false);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
