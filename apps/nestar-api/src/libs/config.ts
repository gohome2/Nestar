import { Types } from 'mongoose';

export const shapeIntoMongoObjectId = (target: string | Types.ObjectId): Types.ObjectId =>
	typeof target === 'string' ? new Types.ObjectId(target) : target;

export const availableAgentSorts = [
	'createdAt',
	'updatedAt',
	'memberLikes',
	'memberViews',
	'memberRank',
];

export const availableMemberSorts = [
	'createdAt',
	'updatedAt',
	'memberLikes',
	'memberViews',
];
