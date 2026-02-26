import { NextResponse } from 'next/server';
import dbConnect from '../../lib/dbConnect';
import Workflow from '../../models/Workflow';

export async function GET() {
  await dbConnect();
  try {
    const workflows = await Workflow.find({});
    return NextResponse.json({ success: true, data: workflows });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    const workflow = await Workflow.create(body);
    return NextResponse.json({ success: true, data: workflow }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
