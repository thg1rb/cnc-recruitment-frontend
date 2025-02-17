import { Block } from "@blocknote/core";
import { DateTime } from "next-auth/providers/kakao";

export interface Award {
    id: string;
    titleEn: string;
    titleTh: string;
    imageURL: string;
    descriptionEn: string;
    descriptionTh: string;
    contentEn: Block[];
    contentTh: Block[];
    status: string;
    awardDate: string;

    createdBy: string;
    updatedAt: string;
    updatedBy: string;
}
export interface CreateAward {
    titleEn: string;
    titleTh: string;
    imageUrl: string;
    descriptionEn: string;
    descriptionTh: string;
    contentEn: Block[];
    contentTh: Block[];
    status: string;
    awardedDate: DateTime;
    createdBy: string;
    updatedBy: string;
}
