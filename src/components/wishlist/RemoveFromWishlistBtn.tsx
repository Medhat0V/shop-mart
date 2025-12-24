"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";

interface Props {  
  id: string;
  handleRemoveFromWishList: (
    productId: string,
    setIsDelete: (value: boolean) => void
  ) => void;
}

export default function RemoveFromWishlistBtn({ id, handleRemoveFromWishList }: Props) {
  const [isDelete, setIsDelete] = useState(false);

  return (
    <Button
      variant="destructive"
      onClick={() => handleRemoveFromWishList(id, setIsDelete)}
      disabled={isDelete}
      className="gap-2 w-full sm:w-auto"
    >
      {isDelete ? <Loader2 className="animate-spin w-4 h-4" /> : <Trash2 className="w-4 h-4"/>}
      {isDelete ? "Removing..." : "Remove"}
    </Button>
  );
}