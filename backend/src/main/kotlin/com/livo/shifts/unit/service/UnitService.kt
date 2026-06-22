package com.livo.shifts.unit.service

import com.livo.shifts.unit.dto.UnitResponse
import com.livo.shifts.unit.mapper.toResponse
import com.livo.shifts.unit.repository.WorkUnitRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class UnitService(
    private val workUnitRepository: WorkUnitRepository,
) {
    @Transactional(readOnly = true)
    fun listUnits(): List<UnitResponse> =
        workUnitRepository.findAllByOrderBySortOrderAscNameAsc().map { it.toResponse() }
}
