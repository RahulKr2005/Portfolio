import test from "node:test";
import assert from "node:assert/strict";
import { normalizeGitHubRepos } from "../../src/services/github.js";

test("normalizeGitHubRepos filters private, forks, profile README, and featured duplicates", () => {
  const sample = [
    {
      id: 1,
      name: "RahulKr2005",
      private: false,
      fork: false,
      size: 10,
      language: null,
      description: "Profile README",
      html_url: "https://github.com/RahulKr2005/RahulKr2005",
    },
    {
      id: 2,
      name: "Interview-Coach-AI",
      private: false,
      fork: false,
      size: 100,
      language: "JavaScript",
      description: "Already featured",
      html_url: "https://github.com/RahulKr2005/Interview-Coach-AI",
    },
    {
      id: 3,
      name: "some-fork",
      private: false,
      fork: true,
      size: 50,
      language: "Python",
      html_url: "https://github.com/RahulKr2005/some-fork",
    },
    {
      id: 4,
      name: "LEETCODE",
      private: false,
      fork: false,
      size: 120,
      language: "Java",
      topics: ["dsa", "java"],
      description: "Java DSA solutions",
      stargazers_count: 2,
      forks_count: 1,
      homepage: "https://example.com/leetcode",
      html_url: "https://github.com/RahulKr2005/LEETCODE",
    },
  ];

  const result = normalizeGitHubRepos(sample);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "LEETCODE");
  assert.equal(result[0].language, "Java");
  assert.deepEqual(result[0].tags, ["Java", "dsa"]);
  assert.equal(result[0].stars, 2);
  assert.equal(result[0].forks, 1);
  assert.equal(result[0].demo, "https://example.com/leetcode");
});
