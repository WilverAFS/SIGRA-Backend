import { NotFoundError } from '#src/common/classes/route-errors.class.ts';
import { RoleMessages } from '#src/common/constants.ts';
import {
  type RoleResource,
  toRoleResource,
} from '#src/entities/role.entity.ts';
import RoleRepo from '#src/repos/role.repo.ts';

async function list(): Promise<RoleResource[]> {
  const roles = await RoleRepo.findAll();
  return roles.map(toRoleResource);
}

async function getOne(id: number): Promise<RoleResource> {
  const role = await RoleRepo.findById(id);
  if (!role) throw new NotFoundError(RoleMessages.NOT_FOUND);
  return toRoleResource(role);
}

export default {
  list,
  getOne,
} as const;
