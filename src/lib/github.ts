// Public repo count, used in the hero stats
export const getRepoCount = async () => {
  try {
    const res = await fetch("https://api.github.com/users/Krishan17212", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.public_repos === "number" ? data.public_repos : null;
  } catch {
    return null;
  }
};
