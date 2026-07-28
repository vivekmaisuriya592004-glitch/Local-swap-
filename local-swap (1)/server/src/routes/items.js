const express = require("express");
const { body, validationResult } = require("express-validator");
const { load, save } = require("../db");
const { requireAuth } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { distanceKm } = require("../utils/distance");
const { sendMail } = require("../utils/mailer");

const router = express.Router();

function withOwner(item, db) {
  const owner = db.users.find((u) => u.id === item.userId);
  return {
    ...item,
    user: owner
      ? { id: owner.id, name: owner.name, email: owner.email, city: owner.city }
      : null,
  };
}

// GET /api/items?city=&category=&type=&lat=&lng=&radiusKm=
router.get("/", (req, res) => {
  const { city, category, type, lat, lng, radiusKm } = req.query;
  const db = load();

  let items = db.items.filter((item) => item.status === "active");

  if (category) {
    items = items.filter((item) =>
      item.category.toLowerCase().includes(category.toLowerCase())
    );
  }
  if (type) items = items.filter((item) => item.type === type);
  if (city && !(lat && lng)) {
    items = items.filter((item) => item.city.toLowerCase().includes(city.toLowerCase()));
  }

  items = items
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((item) => withOwner(item, db));

  if (lat && lng) {
    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    const radius = radiusKm ? parseFloat(radiusKm) : 25;

    items = items
      .filter((item) => item.latitude != null && item.longitude != null)
      .map((item) => ({
        ...item,
        distanceKm: distanceKm(userLat, userLng, item.latitude, item.longitude),
      }))
      .filter((item) => item.distanceKm <= radius)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  res.json(items);
});

router.get("/mine", requireAuth, (req, res) => {
  const db = load();
  const items = db.items
    .filter((item) => item.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(items);
});

router.get("/:id", (req, res) => {
  const db = load();
  const item = db.items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(withOwner(item, db));
});

router.post(
  "/",
  requireAuth,
  upload.single("photo"),
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("category").trim().notEmpty().withMessage("Category is required"),
    body("type").isIn(["sell", "trade"]).withMessage("Type must be 'sell' or 'trade'"),
    body("city").trim().notEmpty().withMessage("City is required"),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { title, description, category, type, price, tradeFor, city, latitude, longitude } = req.body;
    const db = load();

    const item = {
      id: db.nextItemId,
      title,
      description,
      category,
      type,
      price: price ? parseFloat(price) : null,
      tradeFor: tradeFor || null,
      city,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      status: "active",
      createdAt: new Date().toISOString(),
      userId: req.user.id,
    };

    db.items.push(item);
    db.nextItemId += 1;
    save(db);

    res.status(201).json(item);
  }
);

router.patch("/:id/status", requireAuth, (req, res) => {
  const db = load();
  const item = db.items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  if (item.userId !== req.user.id) {
    return res.status(403).json({ error: "You can only update your own listings" });
  }

  const { status } = req.body;
  if (!["active", "swapped"].includes(status)) {
    return res.status(400).json({ error: "Status must be 'active' or 'swapped'" });
  }

  item.status = status;
  save(db);
  res.json(item);
});

router.post(
  "/:id/contact",
  requireAuth,
  [body("message").trim().notEmpty().withMessage("Message cannot be empty")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const db = load();
    const item = db.items.find((i) => i.id === Number(req.params.id));
    if (!item) return res.status(404).json({ error: "Item not found" });

    const owner = db.users.find((u) => u.id === item.userId);
    if (!owner) return res.status(404).json({ error: "Poster no longer exists" });

    await sendMail({
      to: owner.email,
      subject: `Someone is interested in your listing: ${item.title}`,
      text: `${req.user.name} (${req.user.email}) says:\n\n${req.body.message}`,
    });

    res.json({ ok: true });
  }
);

module.exports = router;
