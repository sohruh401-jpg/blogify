import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import ConfirmDialog from "./ConfirmDialog";
import { errorMessage } from "../../api/blogApi";

function PostsTable({ posts, showViews = false }) {
  const { deletePost } = useBlog();
  const navigate = useNavigate();
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");

  if (posts.length === 0) {
    return <p className="table-empty">No posts found.</p>;
  }

  return (
    <>
      {failed && <p className="notice error">{failed}</p>}
      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              {showViews && <th>Views</th>}
              <th>Status</th>
              <th className="right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="t-title">
                  {post.status === "Published" ? (
                    <Link to={`/posts/${post.id}`} title="Open on the site">
                      {post.title}
                    </Link>
                  ) : (
                    post.title
                  )}
                </td>
                <td>
                  <span className="pill pill-cat">{post.category}</span>
                </td>
                <td className="t-muted">{post.date}</td>
                {showViews && (
                  <td className="t-muted">
                    {post.views.toLocaleString("en-US")}
                    <span className="t-unit"> views</span>
                  </td>
                )}
                <td>
                  <span
                    className={
                      post.status === "Published"
                        ? "pill pill-ok"
                        : "pill pill-draft"
                    }
                  >
                    {post.status}
                  </span>
                </td>
                <td className="right">
                  <div className="t-actions">
                    <button
                      className="link-btn"
                      onClick={() => navigate(`/admin/edit/${post.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="link-btn danger"
                      onClick={() => setToDelete(post)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Delete post?"
          text={`“${toDelete.title}” will be removed permanently.`}
          confirmLabel="Delete"
          onCancel={() => setToDelete(null)}
          busy={busy}
          onConfirm={async () => {
            setBusy(true);
            setFailed("");
            try {
              await deletePost(toDelete.id);
              setToDelete(null);
            } catch (err) {
              setFailed(errorMessage(err, "Could not delete the post. Please try again."));
              setToDelete(null);
            } finally {
              setBusy(false);
            }
          }}
        />
      )}
    </>
  );
}

export default PostsTable;
