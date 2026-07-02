import { ExternalLink, GitFork, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  computeLanguageBreakdown,
  getGithubProfile,
  getGithubRepos,
} from "@/lib/github";
import { site } from "@/lib/data";

export async function GithubStats() {
  const [profile, repos] = await Promise.all([getGithubProfile(), getGithubRepos()]);
  const languages = computeLanguageBreakdown(repos);
  const recentRepos = repos.slice(0, 4);

  return (
    <section id="github" className="px-6 py-24 md:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          eyebrow="GitHub"
          title="Activité en temps réel"
          description="Données récupérées directement depuis mon profil GitHub."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Résumé profil */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Profil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-mono text-xl font-semibold text-primary">
                    {profile?.public_repos ?? "—"}
                  </p>
                  <p className="text-xs text-muted">Dépôts</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-primary">
                    {profile?.followers ?? "—"}
                  </p>
                  <p className="text-xs text-muted">Followers</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-primary">
                    {repos.reduce((a, r) => a + r.stargazers_count, 0)}
                  </p>
                  <p className="text-xs text-muted">Stars reçues</p>
                </div>
              </div>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                Voir le profil complet <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </CardContent>
          </Card>

          {/* Langages */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Langages utilisés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {languages.length === 0 && (
                <p className="text-sm text-muted">Aucune donnée disponible pour le moment.</p>
              )}
              {languages.map((lang) => (
                <div key={lang.language} className="flex items-center justify-between text-sm">
                  <span className="text-foreground/90">{lang.language}</span>
                  <span className="font-mono text-xs text-muted">{lang.percentage}%</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Derniers projets */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Derniers dépôts mis à jour</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentRepos.length === 0 && (
                <p className="text-sm text-muted">Aucun dépôt public trouvé.</p>
              )}
              {recentRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md border border-border p-3 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium truncate">{repo.name}</span>
                    <div className="flex items-center gap-2 shrink-0 text-xs text-muted">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </div>
                  </div>
                  {repo.language && (
                    <Badge className="mt-2" variant="outline">
                      {repo.language}
                    </Badge>
                  )}
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
