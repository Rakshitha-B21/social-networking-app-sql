const CURRENT_USER_ID = 1;
const feedEl = document.getElementById("feed");
const usersEl = document.getElementById("users-list");
const engagementEl = document.getElementById("engagement-list");
const toastEl = document.getElementById("toast");

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2400);
}
function initials(name) {
  return (name || "?").trim().charAt(0).toUpperCase();
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function dateLabel(value) {
  if (!value) return "Recently";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Recently" : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}
async function loadFeed() {
  try {
    const response = await fetch(`/api/feed?user_id=${CURRENT_USER_ID}`);
    if (!response.ok) throw new Error();
    const posts = await response.json();
    feedEl.innerHTML = posts.length ? posts.map(post => `
      <article class="post-card">
        <div class="post-head"><span class="avatar" style="background:#e8eee5;color:#536b50">${safe(initials(post.username))}</span>
          <div class="post-meta"><div class="post-name">${safe(post.username)}</div><div class="post-time">${safe(dateLabel(post.created_at))}</div></div>
        </div>
        <p class="post-caption">${safe(post.caption)}</p>
        <div class="post-actions"><button class="like-btn" data-post-id="${post.post_id}">♡ Like</button><span>·</span><span>${post.like_count} likes</span><span style="margin-left:auto">POST #${post.post_id}</span></div>
      </article>`).join("") : '<div class="empty">No posts in your feed yet. Follow someone or share the first thought.</div>';
    feedEl.querySelectorAll(".like-btn").forEach(button => button.addEventListener("click", () => likePost(button.dataset.postId)));
  } catch {
    feedEl.innerHTML = '<div class="empty">Could not load posts. Check your MySQL connection and sample data.</div>';
  }
}
async function loadUsers() {
  try {
    const response = await fetch("/api/users");
    if (!response.ok) throw new Error();
    const users = await response.json();
    usersEl.innerHTML = users.filter(user => user.user_id !== CURRENT_USER_ID).slice(0, 5).map(user => `
      <div class="person-row"><span class="avatar" style="background:#f0e4d9;color:#8b6d57">${safe(initials(user.username))}</span>
        <div class="person-info"><div class="person-name">${safe(user.username)}</div><div class="person-sub">Member since ${safe(new Date(user.joined_on).getFullYear() || "—")}</div></div>
        <button class="follow-btn" data-user-id="${user.user_id}">Follow +</button>
      </div>`).join("") || '<div class="empty">No other members yet.</div>';
    usersEl.querySelectorAll(".follow-btn").forEach(button => button.addEventListener("click", () => followUser(button.dataset.userId, button)));
  } catch {
    usersEl.innerHTML = '<div class="empty">Could not load members.</div>';
  }
}
async function loadEngagement() {
  try {
    const response = await fetch("/api/engagement");
    if (!response.ok) throw new Error();
    const rows = await response.json();
    engagementEl.innerHTML = rows.slice(0, 4).map((row, index) => `
      <div class="engagement-row"><span class="rank">0${index + 1}</span><div class="engagement-text"><strong>${safe(row.username || "Community member")} · ${Number(row.like_count || 0)} likes</strong>${safe(row.caption || "A community post")}</div></div>
    `).join("") || '<div class="empty">No engagement data yet.</div>';
  } catch {
    engagementEl.innerHTML = '<div class="empty">Run the SQL view script to see insights.</div>';
  }
}
async function likePost(postId) {
  try {
    const response = await fetch(`/api/posts/${postId}/like`, {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ user_id: CURRENT_USER_ID })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not like post");
    toast("Post liked");
    loadFeed();
  } catch (error) { toast(error.message); }
}
async function followUser(userId, button) {
  try {
    const response = await fetch(`/api/users/${userId}/follow`, {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ follower_id: CURRENT_USER_ID })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not follow user");
    button.textContent = "Following";
    button.disabled = true;
    toast("You are now following this member");
    loadFeed();
  } catch (error) { toast(error.message); }
}
document.getElementById("post-form").addEventListener("submit", async event => {
  event.preventDefault();
  const input = document.getElementById("caption");
  const caption = input.value.trim();
  if (!caption) return;
  try {
    const response = await fetch("/api/posts", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ user_id: CURRENT_USER_ID, caption })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not publish post");
    input.value = "";
    toast("Your post is live");
    loadFeed();
    loadEngagement();
  } catch (error) { toast(error.message); }
});
loadFeed();
loadUsers();
loadEngagement();