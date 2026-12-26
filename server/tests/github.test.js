import test from "node:test";
import assert from "node:assert/strict";
import { normalizeGitHubRepos } from "../../src/services/github.js";

test("normalizeGitHubRepos excludes rainfallback, rainfallfront, profile README, forks, and curated duplicates", () => {
  const sample = [
    {
      id: 1,
      name: "rainfallback",
      private: false,
      fork: false,
      size: 100,
      language: "Python",
      html_url: "https://github.com/RahulKr2005/rainfallback",
    },
    {
      id: 2,
      name: "rainfallfront",
      private: false,
      fork: false,
      size: 100,
      language: "TypeScript",
      html_url: "https://github.com/RahulKr2005/rainfallfront",
    },
    {
      id: 3,
      name: "RahulKr2005",
      private: false,
      fork: false,
      size: 10,
      language: null,
      html_url: "https://github.com/RahulKr2005/RahulKr2005",
    },
    {
      id: 4,
      name: "LEETCODE",
      private: false,
      fork: false,
      size: 120,
      language: "Java",
      html_url: "https://github.com/RahulKr2005/LEETCODE",
    },
    {
      id: 5,
      name: "new-devops-pipeline",
      private: false,
      fork: false,
      size: 80,
      language: "Python",
      topics: ["devops", "docker"],
      description: "Automated CI/CD deployment pipeline",
      homepage: "https://devops-demo.netlify.app",
      html_url: "https://github.com/RahulKr2005/new-devops-pipeline",
    },
  ];

  const result = normalizeGitHubRepos(sample);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "new devops pipeline");
  assert.equal(result[0].status, "LIVE");
  assert.equal(result[0].demo, "https://devops-demo.netlify.app");
});
