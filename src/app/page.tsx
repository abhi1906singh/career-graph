"use client";

import { useEffect, useState } from "react";

import CareerPathExplorer from "./components/CareerPathExplorer";
import CareerRecommendations from "./components/CareerRecommendations";
import DeveloperProfile from './components/DeveloperProfile'
import DeveloperSelector from "./components/DeveloperSelector";
import Stats from "./components/Stats";

type Developer = {
  name: string;
  experience: number;
};

type DeveloperProfileData = {
  name: string;
  experience: number;
  skills: string[];
  projects: {
    name: string;
    description: string;
  }[];
};

type CareerRole = {
  role: string;
  matchedSkills: number;
};

export default function Home() {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [selectedDeveloper, setSelectedDeveloper] =
    useState("");

  const [profile, setProfile] =
    useState<DeveloperProfileData | null>(null);

  const [recommendations, setRecommendations] =
    useState<CareerRole[]>([]);

  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] =
    useState(false);
  const [error, setError] = useState("");

  // Load developers
  useEffect(() => {
    async function loadDevelopers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/developers"
        );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch developers"
          );
        }

        const result = await response.json();

        setDevelopers(result.data);

        if (result.data.length > 0) {
          setSelectedDeveloper(
            result.data[0].name
          );
        }
      } catch (error) {
        console.error(
          "Failed to load developers:",
          error
        );

        setError(
          "Unable to load developers."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDevelopers();
  }, []);

  // Load selected developer data
  useEffect(() => {
    if (!selectedDeveloper) {
      return;
    }

    async function loadDeveloperData() {
      try {
        setProfileLoading(true);

        const encodedName =
          encodeURIComponent(
            selectedDeveloper
          );

        const [
          profileResponse,
          recommendationsResponse,
        ] = await Promise.all([
          fetch(
            `/api/developers/${encodedName}`
          ),
          fetch(
            `/api/recommendations?developer=${encodedName}`
          ),
        ]);

        if (
          !profileResponse.ok ||
          !recommendationsResponse.ok
        ) {
          throw new Error(
            "Failed to load developer information"
          );
        }

        const profileResult =
          await profileResponse.json();

        const recommendationsResult =
          await recommendationsResponse.json();

        setProfile(profileResult.data);

        setRecommendations(
          recommendationsResult.data
        );
      } catch (error) {
        console.error(
          "Failed to load developer data:",
          error
        );

        setProfile(null);
        setRecommendations([]);
      } finally {
        setProfileLoading(false);
      }
    }

    loadDeveloperData();
  }, [selectedDeveloper]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* Header */}
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              CareerGraph
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Explore skills, technologies and career
              paths
            </p>
          </div>

          <div className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
            Powered by CognoDB
          </div>
        </header>

        {/* Hero */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-medium text-blue-400">
            GRAPH EXPLORER
          </p>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight">
            Discover how your skills connect to your
            next career opportunity.
          </h2>

          <p className="mt-4 max-w-2xl text-slate-400">
            Explore relationships between skills,
            projects, technologies and career roles
            using a connected career graph.
          </p>
        </section>

        {/* Developer Selector */}
        <DeveloperSelector
          developers={developers}
          selectedDeveloper={
            selectedDeveloper
          }
          setSelectedDeveloper={
            setSelectedDeveloper
          }
          loading={loading}
          error={error}
        />

        {/* Stats */}
        <Stats
          developers={developers.length}
          skills={12}
          careerRoles={7}
        />

        {/* Profile */}
        <DeveloperProfile
          profile={profile}
          loading={profileLoading}
        />

        {/* Recommendations */}
        {profile && (
          <div className="mt-6">
            <CareerRecommendations
              recommendations={
                recommendations
              }
            />
          </div>
        )}

        {/* Career Path */}
        {profile && (
          <CareerPathExplorer
            skills={profile.skills}
            key={profile.name}
          />
        )}
      </div>
    </main>
  );
}