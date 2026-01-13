import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const filePath = path.join(process.cwd(), "data", "contacts.json");

export async function GET() {
  const data = await fs.readFile(filePath, "utf8");
  return NextResponse.json(JSON.parse(data));
}

export async function POST(request) {
  const data = await fs.readFile(filePath, "utf8");
  const contacts = JSON.parse(data);

  const newData = await request.json();
  newData.id = Date.now();

  contacts.push(newData);

  await fs.writeFile(filePath, JSON.stringify(contacts, null, 2));

  return NextResponse.json(newData, { status: 201 });
}


export async function PUT(request) {
  const data = await fs.readFile(filePath, "utf8");
  const contacts = JSON.parse(data);

  const updatedData = await request.json();

  const i = contacts.findIndex(c => c.id === updatedData.id);

  if (i === -1) {
    return NextResponse.json(
      { error: "Contact not found" },
    );
  }

  contacts[i] = updatedData;

  await fs.writeFile(filePath, JSON.stringify(contacts, null, 2));

  return NextResponse.json(updatedData);
}

export async function DELETE(request) {
  const data = await fs.readFile(filePath, "utf8");
  const contacts = JSON.parse(data);

  const deleteData = await request.json();

  const filtered = contacts.filter(a => a.id !== deleteData.id);

  await fs.writeFile(filePath, JSON.stringify(filtered, null, 2));

  return NextResponse.json({ success: true });
}