export interface IdolGroupMembership {
  membershipId?: string;
  joinedAt?: string;
  leftAt?: string;
  groupName?: string;
  group?: {
    groupId?: string;
    groupName?: string;
  };
}

export interface Idol {
  idolId: string;
  idolName: string;
  memberColor?: string;
  birthDate?: string; // YYYY-MM-DD 形式
  birthplace?: string;
  imageUrl?: string;
  snsAccount?: string;
  GroupMemberships?: IdolGroupMembership[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IdolCreateRequest {
  idolName: string;
  groupId?: string;
  memberColor?: string;
  birthDate?: string;
  birthplace?: string;
  imageUrl?: string;
  snsAccount?: string;
}