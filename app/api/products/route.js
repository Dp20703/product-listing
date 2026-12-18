import pool from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/products -> all products as JSON
export async function GET() {
  try {
    const result = await pool.query(
      "SELECT id,name,category,price,created_at FROM products ORDER BY id DESC",
    );

    // pg returns NUMERIC columns as strings, so convert price to a number
    const products = result.rows.map((row) => ({
      ...row,
      price: Number(row.price),
    }));

    return NextResponse.json(products);
  } catch (error) {
    console.error("GET /api/products failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

// POST /api/products -> add one product, return 201
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category =
    typeof body.category === "string" ? body.category.trim() : "";
  const priceMissing =
    body.price === undefined || body.price === null || body.price === "";
  const price = Number(body.price);

  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (name.length > 100) {
    return NextResponse.json(
      { error: "Name must be 100 characters or less" },
      { status: 400 },
    );
  }
  if (!category) {
    return NextResponse.json(
      { error: "Category is required" },
      { status: 400 },
    );
  }
  if (category.length > 50) {
    return NextResponse.json(
      { error: "Category must be 50 characters or less" },
      { status: 400 },
    );
  }
  if (priceMissing || !Number.isFinite(price)) {
    return NextResponse.json(
      { error: "Price is required and must be a number" },
      { status: 400 },
    );
  }
  if (price < 0) {
    return NextResponse.json(
      { error: "Price cannot be negative" },
      { status: 400 },
    );
  }

  try {
    const result = await pool.query(
      `INSERT INTO products (name,category,price) values($1,$2,$3)RETURNING id , name,category ,price , created_at`,
      [name, category, price],
    );

    const product = { ...result.rows[0], price: Number(result.rows[0].price) };
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 },
    );
  }
}
