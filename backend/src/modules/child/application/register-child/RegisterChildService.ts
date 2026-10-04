import { ChildRepository, RegisterChildCommand, RegisterChildUseCase } from "../index";
import { Id, IdGenerator } from "../../../../shared/domain";
import { Child } from "../../domain";
import Parent from "../../../parent/domain/entities/Parent";
import ParentRepository from "../../../parent/application/ports/ParentRepository";
import { RegisterChildParent } from "./Schemas/RegisterChildParentSchema";
import { ChildParentRelationship } from "./Schemas/ChildParentRelationshipSchema";
import { RegisterChild } from "./Schemas/ChildSchema";

type ParentDetails = { parentId: string; childParentRelationship: ChildParentRelationship };

export default class RegisterChildService implements RegisterChildUseCase {
  constructor(
    private readonly idGenerator: IdGenerator,
    private readonly childRepository: ChildRepository,
    private readonly parentRepository: ParentRepository,
  ) {}

  async register(command: RegisterChildCommand): Promise<string> {
    // convert to child entity

    const fatherId = Id.create(this.idGenerator.generate());
    const motherId = Id.create(this.idGenerator.generate());
    const domainFather = this.createDomainParent(fatherId, command.father);
    const domainMother = this.createDomainParent(motherId, command.mother);
    const domainChild = this.createDomainChild(
      command.child,
      this.getParentDetail(fatherId.value, command.Father.relationship),
      this.getParentDetail(motherId.value, command.Mother.relationship),
    );

    await this.parentRepository.add(domainFather);
    await this.parentRepository.add(domainMother);
    return await this.childRepository.save(domainChild);
  }

  private createDomainParent(parentId: Id, parent: RegisterChildParent) {
    return Parent.create(
      parentId,
      parent.title,
      parent.firstName,
      parent.middleName,
      parent.lastName,
      parent.gender,
      parent.address,
    );
  }

  private createDomainChild(
    child: RegisterChild,
    fatherDetails: ParentDetails,
    motherDetails: ParentDetails,
  ): Child {
    return Child.create(
      Id.create(this.idGenerator.generate()),
      child.firstName,
      child.middleName?.trim() || null,
      child.lastName,
      child.gender,
      child.birthGender,
      child.birthDate,
      child.address,
      [
        {
          parentId: fatherDetails.parentId,
          role: fatherDetails.childParentRelationship.role,
          relationship: fatherDetails.childParentRelationship.relationship,
        },
        {
          parentId: motherDetails.parentId,
          role: motherDetails.childParentRelationship.role,
          relationship: motherDetails.childParentRelationship.relationship,
        },
      ],
    );
  }

  private getParentDetail(parentId: string, relationship: ChildParentRelationship): ParentDetails {
    return { parentId, childParentRelationship: relationship };
  }
}
