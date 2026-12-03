package br.com.d2s.service.customer.mapper;

import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "status", constant = "COMPLETED")
    User toUser(PostUserDto dto);

    void updateEntityFromDto(PostUserDto postUserDto, @MappingTarget User user);
}
