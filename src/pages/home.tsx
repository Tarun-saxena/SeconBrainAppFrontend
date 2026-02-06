import { useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Card } from "../components/card";
import { CreateContentModal } from "../components/createContentModal";
import { YoutubeIcon } from "../icons/youtube";
import { XIcon } from "../icons/x";
import { DeleteIcon } from "../icons/delete";
import { LinkIcon } from "../icons/link";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const sampleCards = [
    {
      id: 1,
      title: "YouTube Video",
      description: "https://youtu.be/BWnZuN_7onU?si=1BIdjcL8xVOLzhWR",
      date: new Date(),
      icon: <YoutubeIcon size="md" />,
    },
    {
      id: 2,
      title: "Tweet",
      description:
        "https://x.com/mahanot_dikshit/status/2018255547053814085?s=20",
      date: new Date(),
      icon: <XIcon size="md" />,
    },
    {
      id: 3,
      title: "Article",
      description:
        "A great article about React best practices and modern development workflows.",
      date: new Date(),
      icon: <DeleteIcon size="md" />,
    },
    {
      id: 4,
      title: "Bookmark",
      description: "https://example.com/interesting-resource",
      date: new Date(),
      icon: <LinkIcon size="md" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
      <div className="flex h-screen overflow-hidden">
      
      
        <Sidebar onNewContent={() => setModalOpen(true)} />

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-white mb-2">
                Your Second Brain
              </h1>
              <p className="text-neutral-400 text-sm">
                All your saved content in one place
              </p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sampleCards.map((card) => (
                <Card
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  date={card.date}
                  icon={card.icon}
                />
              ))}
            </div>

        
            {sampleCards.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="rounded-full bg-neutral-800 p-6 mb-4">
                  <DeleteIcon size="lg" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">
                  No content yet
                </h3>
                <p className="text-neutral-400 mb-6 max-w-sm">
                  Start building your second brain by saving your first piece of
                  content.
                </p>
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-2.5 bg-black text-white rounded-xl font-medium hover:bg-neutral-900 transition"
                >
                  Create Content
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateContentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
