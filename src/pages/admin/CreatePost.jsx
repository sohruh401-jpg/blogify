import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import * as api from "../../api/blogApi";
import { ErrorState } from "../../components/Status";
import { UploadIcon, TrashIcon } from "../../components/Icons";

const MAX_SIDE = 1000;

// Shrinks the chosen picture so it is quick to send to the server
function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function CreatePost({ editing = null }) {
  const navigate = useNavigate();
  const { addPost, updatePost } = useBlog();
  const originalContent = editing?.body || "";
  const categoryOptions = api.CATEGORIES;

  const [title, setTitle] = useState(editing?.title || "");
  const [content, setContent] = useState(originalContent);
  const [category, setCategory] = useState(editing?.category || "");
  const [image, setImage] = useState(editing?.image || "");
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const fileInput = useRef(null);

  const pickFile = async (file) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setErrors((e) => ({ ...e, image: "Please choose a PNG, JPG or WEBP image." }));
      return;
    }
    try {
      setImage(await readImage(file));
      setErrors((e) => ({ ...e, image: "" }));
    } catch {
      setErrors((e) => ({ ...e, image: "This image could not be read." }));
    }
  };

  const validate = () => {
    const next = {};
    if (title.trim().length < 3) next.title = "Title must be at least 3 characters.";
    if (content.trim().length < 20) next.content = "Content must be at least 20 characters.";
    if (!category) next.category = "Please choose a category.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const save = async (status) => {
    if (!validate() || saving) return;

    const data = {
      title: title.trim(),
      body: content.trim(),
      category,
      status,
      image: image || `https://picsum.photos/seed/${encodeURIComponent(title.trim())}/1200/750`,
    };

    setSaving(true);
    try {
      if (editing) {
        await updatePost(editing.id, data);
        navigate("/admin/posts", { state: { message: `“${data.title}” was updated.` } });
      } else {
        await addPost(data);
        const message =
          status === "Published" ? `“${data.title}” is now live on the blog.` : `“${data.title}” was saved as a draft.`;
        navigate("/admin/posts", { state: { message } });
      }
    } catch (err) {
      setErrors((e) => ({ ...e, form: api.errorMessage(err, "Could not save the post. Please try again.") }));
      setSaving(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    save("Published");
  };

  const preview = image || null;

  return (
    <div className="admin-page narrow">
      <div className="admin-head">
        <h1>{editing ? "Edit Post" : "Create New Post"}</h1>
        <p>{editing ? "Update the details of your blog post" : "Fill in the details to create a new blog post"}</p>
      </div>

      <form className="post-form" onSubmit={onSubmit} noValidate>
        <section className="panel form-main">
          <label className="field">
            <span>Post Title</span>
            <input
              type="text"
              placeholder="Enter post title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-invalid={!!errors.title}
            />
            {errors.title && <small className="field-error">{errors.title}</small>}
          </label>

          <label className="field grow">
            <span>Content</span>
            <textarea
              placeholder="Write your post content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              aria-invalid={!!errors.content}
            />
            {errors.content ? (
              <small className="field-error">{errors.content}</small>
            ) : (
              <small className="field-hint">Leave an empty line between paragraphs.</small>
            )}
          </label>
        </section>

        <div className="form-side">
          <section className="panel">
            <h2 className="side-title">Post Settings</h2>
            <label className="field">
              <span>Category</span>
              <select
                className="a-select full"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-invalid={!!errors.category}
              >
                <option value="" disabled>
                  Select category
                </option>
                {categoryOptions.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              {errors.category && <small className="field-error">{errors.category}</small>}
            </label>
          </section>

          <section className="panel">
            <h2 className="side-title">Featured Image</h2>

            {preview ? (
              <div className="image-preview">
                <img src={preview} alt="Featured" />
                <button type="button" className="image-remove" onClick={() => setImage("")} aria-label="Remove image">
                  <TrashIcon size={15} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={dragging ? "dropzone dragging" : "dropzone"}
                onClick={() => fileInput.current.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer.files[0]);
                }}
              >
                <UploadIcon size={24} />
                <span>Click to upload or drag and drop</span>
                <small>PNG, JPG or WEBP</small>
              </button>
            )}
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={(e) => pickFile(e.target.files[0])}
            />
            {errors.image && <small className="field-error">{errors.image}</small>}
          </section>

          {errors.form && <p className="field-error">{errors.form}</p>}
          <div className="form-actions">
            <button type="submit" className="a-btn a-btn-primary" disabled={saving}>
              {saving ? "Saving…" : editing?.status === "Published" ? "Update Post" : "Publish Post"}
            </button>
            {!editing && (
              <button type="button" className="a-btn a-btn-outline" onClick={() => save("Draft")}>
                Save Draft
              </button>
            )}
            {editing && editing.status === "Draft" && (
              <button type="button" className="a-btn a-btn-outline" onClick={() => save("Draft")}>
                Keep as Draft
              </button>
            )}
            <button type="button" className="a-btn a-btn-outline" onClick={() => navigate("/admin/posts")}>
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// Loads the full post from the API, then shows the same form filled in
export function EditPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setStatus("loading");
    api
      .getPost(id)
      .then((data) => alive && (setPost(data.post), setStatus("ready")))
      .catch((err) => {
        if (!alive) return;
        if (err.status === 404) return setStatus("missing");
        setLoadError(api.errorMessage(err, "Could not load this post."));
        setStatus("error");
      });
    return () => {
      alive = false;
    };
  }, [id, attempt]);

  if (status === "loading") return <p className="table-empty">Loading post…</p>;
  if (status === "error") return <ErrorState message={loadError} onRetry={() => setAttempt((n) => n + 1)} />;

  if (status === "missing") {
    return (
      <div className="admin-page">
        <div className="admin-head">
          <h1>Post not found</h1>
          <p>It may have been deleted.</p>
        </div>
      </div>
    );
  }

  return <CreatePost key={id} editing={post} />;
}

export default CreatePost;
