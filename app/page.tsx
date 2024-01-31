"use client";

import { CommentDialog } from "@/components/comment-dialog";

export default function Home() {
  return (
    <main>
      <p className="lead">CNC HOME</p>
      <p className="muted">
        A modal dialog that interrupts the user with important content and
        expects a response.
      </p>
      <p>
        The king, seeing how much happier his subjects were, realized the error
        of his ways and repealed the joke tax.
      </p>
      <CommentDialog />
    </main>
  );
}
