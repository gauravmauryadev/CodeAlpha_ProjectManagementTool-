"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderKanban,
  Search,
  Plus,
  Loader2,
  Trash2,
  Calendar,
  Users,
  BarChart,
  ArrowRight,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import { useAuthStore } from "@/store/useAuthStore";
import { useProjectStore } from "@/store/useProjectStore";
import { cn, getInitials, getAvatarColor, formatDate } from "@/lib/utils";

export default function ProjectsPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { projects, fetchProjects, deleteProject } = useProjectStore();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProjects().finally(() => setLoading(false));
  }, [fetchProjects]);

  // Apply filters
  const filteredProjects = projects.filter((project) => {
    if (
      search &&
      !project.name.toLowerCase().includes(search.toLowerCase()) &&
      !project.description?.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <AppShell>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 py-5 md:py-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 shrink-0">
          <div>
            <h1 className="text-2xl sm:text-[32px] md:text-[40px] font-extrabold tracking-tight text-white mb-1 sm:mb-2">
              Projects
            </h1>
            <p className="text-[13px] sm:text-[14px] md:text-[15px] font-medium text-zinc-400">
              Manage and view all your workspaces and projects.
            </p>
          </div>
          <button
            onClick={() => useProjectStore.getState().setCreateModalOpen(true)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all shrink-0 w-full sm:w-auto cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            New Project
          </button>
        </div>

        {/* Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 shrink-0">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by name..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-[14px] text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-10">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-20 bg-zinc-900 border border-zinc-800 rounded-2xl">
              <FolderKanban className="w-12 h-12 text-zinc-600 mx-auto mb-4 opacity-50" />
              <p className="text-[14px] font-semibold text-zinc-400">
                No projects found.
              </p>
              <p className="text-[12px] text-zinc-500 mt-1">
                Try a different search or create a new project.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((project) => {
                const totalTasks = (project as any).tasks?.length || 0;
                const completedTasks =
                  (project as any).tasks?.filter((t: any) => t.status === "done")
                    .length || 0;
                const progress =
                  totalTasks > 0
                    ? Math.round((completedTasks / totalTasks) * 100)
                    : 0;

                const userIdStr = user ? String((user as any).id || (user as any)._id) : "";
                const ownerIdStr = project.owner ? String(typeof project.owner === "object" ? (project.owner as any)._id : project.owner) : "";
                const isOwner = Boolean(userIdStr && ownerIdStr && userIdStr === ownerIdStr) || (user as any)?.role === 'admin';

                return (
                  <div
                    key={project._id}
                    onClick={() => router.push(`/board/${project._id}`)}
                    className="group bg-zinc-900 border border-zinc-800 hover:border-indigo-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/20 cursor-pointer flex flex-col relative overflow-hidden"
                  >
                    {/* Top Section */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                        <FolderKanban className="w-6 h-6 text-indigo-400" />
                      </div>
                      {isOwner && (
                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            if (window.confirm("Are you sure you want to delete this project?")) {
                              try {
                                await deleteProject(project._id);
                              } catch (error: any) {
                                alert("Failed to delete project");
                              }
                            }
                          }}
                          className="w-8 h-8 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-zinc-400 hover:text-red-500 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-[18px] font-bold text-white mb-2 truncate">
                      {project.name}
                    </h3>
                    <p className="text-[13px] text-zinc-400 line-clamp-2 mb-6 min-h-[40px]">
                      {project.description || "No description provided."}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <BarChart className="w-4 h-4" />
                        <span className="text-[12px] font-bold">
                          {progress}% Done
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Users className="w-4 h-4" />
                        <span className="text-[12px] font-bold">
                          {project.members?.length || 1} Mem
                        </span>
                      </div>
                    </div>

                    {/* Footer - Members & Arrow */}
                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {project.members?.slice(0, 3).map((m: any, i: number) => {
                          const memberName = typeof m === "object" ? m.name : "U";
                          return (
                            <div
                              key={i}
                              className={cn(
                                "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-[#12141D]",
                                getAvatarColor(memberName)
                              )}
                              title={memberName}
                            >
                              {getInitials(memberName)}
                            </div>
                          );
                        })}
                        {(project.members?.length || 0) > 3 && (
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-zinc-400 bg-zinc-800/50 border-2 border-[#12141D]">
                            +{(project.members?.length || 0) - 3}
                          </div>
                        )}
                      </div>
                      <ArrowRight className="w-5 h-5 text-zinc-500 opacity-0 group-hover:opacity-100 group-hover:text-indigo-400 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
