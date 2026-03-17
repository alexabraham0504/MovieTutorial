import { fieldsProxy } from "@serenity-is/corelib";

export interface GenreRow {
    GenreId?: number;
    Name?: string;
}

export abstract class GenreRow {
    static readonly idProperty = 'GenreId';
    static readonly nameProperty = 'Name';
    static readonly localTextPrefix = 'MovieDB.Genre';
    static readonly lookupKey = 'MovieDB.Genre';
    static readonly deletePermission = 'General';
    static readonly insertPermission = 'General';
    static readonly readPermission = 'General';
    static readonly updatePermission = 'General';

    static readonly Fields = fieldsProxy<GenreRow>();
}
