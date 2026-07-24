export type MediaType='movie'|'tv'|'anime';
export type ListStatus='watching'|'completed'|'plan'|'favorite'|'dropped'|'paused'|'hidden';
export type Media={id:string;source:'tmdb'|'anilist';type:MediaType;title:string;originalTitle?:string;overview:string;poster:string|null;backdrop:string|null;year?:number;rating?:number;genres?:string[];runtime?:number;episodeCount?:number;seasonCount?:number;status?:string;trailer?:string|null;cast?:Person[];crew?:Person[];seasons?:Season[];recommendations?:Media[];similar?:Media[]};
export type Person={id:string;name:string;role?:string;image?:string|null};
export type Season={id:string;title:string;seasonNumber:number;episodeCount:number;poster?:string|null;episodes?:Episode[]};
export type Episode={id:string;seasonNumber:number;episodeNumber:number;title:string;overview?:string;airDate?:string|null;runtime?:number;image?:string|null};
export type LibraryEntry={id?:string;mediaId:string;source:Media['source'];mediaType:MediaType;title:string;poster?:string|null;status:ListStatus;progress:number;rating?:number|null;notes?:string;startedAt?:string|null;finishedAt?:string|null;rewatchCount:number;watchedEpisodes:string[];updatedAt?:string};
export type Settings={theme:'system'|'light'|'dark';language:'ar'|'en';notifications:boolean};