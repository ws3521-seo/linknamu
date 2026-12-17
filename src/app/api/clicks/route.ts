import { NextResponse } from "next/server";
import { getMongoClient, DB_NAME } from "@/lib/mongodb";
import { links } from "@/data/profile";

export const dynamic = "force-dynamic";

const validIds = new Set(links.map((l) => l.id));

async function getCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(DB_NAME).collection<{ _id: string; count: number }>("clicks");
}

/** 링크 클릭 1회 기록: body { id } */
export async function POST(req: Request) {
  let id: unknown;
  try {
    ({ id } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  const col = await getCollection();
  if (!col) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않았습니다" },
      { status: 503 }
    );
  }

  await col.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
  return NextResponse.json({ ok: true });
}

/** 링크별 클릭 수 조회 */
export async function GET() {
  const col = await getCollection();
  if (!col) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않았습니다" },
      { status: 503 }
    );
  }
  const docs = await col.find().toArray();
  const counts = Object.fromEntries(
    links.map((l) => [l.id, docs.find((d) => d._id === l.id)?.count ?? 0])
  );
  return NextResponse.json(counts);
}
