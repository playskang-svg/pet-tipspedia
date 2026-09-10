import { Breed, BreedHealthProfile } from '../types';
import { BREED_HEALTH_PROFILES, getBreedHealthProfile } from './breedHealthAndToysData';
import { DOG_HEALTH_PROFILES } from './breedHealthProfilesDogs';
import { CAT_HEALTH_PROFILES } from './breedHealthProfilesCats';

/** 품종별 건강 프로필의 단일 조회 지점. 파일이 나뉘어도 찾는 곳은 여기 하나다. */
export const ALL_BREED_HEALTH_PROFILES: Record<string, BreedHealthProfile> = {
  ...BREED_HEALTH_PROFILES,
  ...DOG_HEALTH_PROFILES,
  ...CAT_HEALTH_PROFILES,
};

export function resolveBreedHealthProfile(breed: Breed): BreedHealthProfile {
  return ALL_BREED_HEALTH_PROFILES[breed.id] ?? getBreedHealthProfile(breed);
}
