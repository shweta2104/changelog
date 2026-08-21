import Changelog from "../models/Changelog.js";

// This function converts a regular text string (like a blog post title) into a "slug," which is a clean, URL-friendly format
const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()

    /* Removes all special characters (like !, @, ?, ,).

\w means any word character (letters, numbers, underscores).

\s means any space.

- means a hyphen.

The ^ at the start of the brackets means "NOT". So, this regex deletes anything that is not a letter, number, space, or hyphen.
Example: "hello world!!!" → "hello world"*/
    .replace(/[^\w\s-]/g, "")

    /*.replace(/[\s_-]+/g, "-")
Finds spaces, underscores, or existing hyphens, and replaces them with a single hyphen (-). The + ensures that if there are multiple spaces or underscores in a row, they are combined into just one hyphen.
Example: "hello   world_today" → "hello-world-today" */
    .replace(/[\s_-]+/g, "-")

/*.replace(/^-+|-+$/g, "")
Cleans up the edges by removing any hyphens stuck at the very beginning (^-+) or the very end (|-+$) of the string. This usually happens if the original string had special characters or spaces at its edges.
Example: "-hello-world-" → "hello-world" */
    .replace(/^-+|-+$/g, "");
};

export const getAllChangelogs = async (req,res)=>{
    try{
        const { status, category, search } = req.query;

        /*Initializes an empty object. This will be used to build the specific conditions for the database query. If no query parameters are passed, this remains empty, meaning "fetch everything". */
        
        const filter={};

        /*If a status is provided and isn't literally the word "all", it capitalizes the first letter (e.g., changing "published" to "Published") to match the database's formatting, then adds it to the filter object. */
        
        if(status && status!=="all")
        {
            filter.status = status.charAt(0).toUpperCase()+status.slice(1);
        }
        if(category && category!== "all"){
            filter.category= category;
        }
        if(search){
            filter.title={$regex:search, $options:"i"};
        }

        const changelogs = await Changelog.find(filter).populate("author", "name email").sort({ createdAt: -1 });
        res.status(200).json({ success: true, changelogs });
    }catch(error)
    {
        res.status(500).json({ message: "Failed to fetch changelogs", error: error.message });
    }
};

// 2. GET SINGLE CHANGELOG BY ID / SLUG
export const getChangelogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const changelog = await Changelog.findOne({ slug }).populate("author", "name email");

    if (!changelog) {
      return res.status(404).json({ message: "Changelog entry not found" });
    }

    res.status(200).json({ success: true, changelog });
  } catch (error) {
    res.status(500).json({ message: "Error fetching changelog", error: error.message });
  }
};

// 3. CREATE CHANGELOG (Admin only)
export const createChangelog = async (req, res) => {
  try {
    const { title, category, contentMarkdown, coverImage, status } = req.body;

    let baseSlug = generateSlug(title);
    let uniqueSlug = baseSlug;
    let counter = 1;

    // Check slug collision
    while (await Changelog.findOne({ slug: uniqueSlug })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newChangelog = await Changelog.create({
      title,
      slug: uniqueSlug,
      category: category || "#New",
      contentMarkdown,
      coverImage: coverImage || "",
      status: status || "Draft",
      publishedAt: status === "Published" ? new Date() : null,
      author: req.user?._id,
    });

    res.status(201).json({ success: true, changelog: newChangelog });
  } catch (error) {
    res.status(500).json({ message: "Failed to create changelog", error: error.message });
  }
};

// 4. UPDATE CHANGELOG (Admin only)
export const updateChangelog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, contentMarkdown, coverImage, status } = req.body;

    const changelog = await Changelog.findById(id);
    if (!changelog) {
      return res.status(404).json({ message: "Changelog entry not found" });
    }

    if (title && title !== changelog.title) {
      changelog.title = title;
      changelog.slug = generateSlug(title);
    }
    if (category) changelog.category = category;
    if (contentMarkdown) changelog.contentMarkdown = contentMarkdown;
    if (coverImage !== undefined) changelog.coverImage = coverImage;
    if (status) {
      changelog.status = status;
      if (status === "Published" && !changelog.publishedAt) {
        changelog.publishedAt = new Date();
      }
    }

    await changelog.save();
    res.status(200).json({ success: true, changelog });
  } catch (error) {
    res.status(500).json({ message: "Failed to update changelog", error: error.message });
  }
};

// 5. DELETE CHANGELOG (Admin only)
export const deleteChangelog = async (req, res) => {
  try {
    const { id } = req.params;
    const changelog = await Changelog.findByIdAndDelete(id);

    if (!changelog) {
      return res.status(404).json({ message: "Changelog entry not found" });
    }

    res.status(200).json({ success: true, message: "Changelog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete changelog", error: error.message });
  }
};