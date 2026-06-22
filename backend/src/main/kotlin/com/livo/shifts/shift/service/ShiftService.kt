package com.livo.shifts.shift.service

import com.livo.shifts.common.exception.ShiftNotFoundException
import com.livo.shifts.common.exception.UnitNotFoundException
import com.livo.shifts.shift.dto.ShiftRequest
import com.livo.shifts.shift.dto.ShiftResponse
import com.livo.shifts.shift.entity.Category
import com.livo.shifts.shift.entity.ShiftStatus
import com.livo.shifts.shift.mapper.toEntity
import com.livo.shifts.shift.mapper.toResponse
import com.livo.shifts.shift.repository.ShiftRepository
import com.livo.shifts.unit.repository.WorkUnitRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class ShiftService(
    private val shiftRepository: ShiftRepository,
    private val workUnitRepository: WorkUnitRepository,
) {
    @Transactional
    fun create(request: ShiftRequest): ShiftResponse {
        val unitId = requireNotNull(request.unitId)
        val workUnit = workUnitRepository.findById(unitId)
            .orElseThrow { UnitNotFoundException(unitId) }
        val shift = shiftRepository.save(request.toEntity(workUnit))
        return shift.toResponse()
    }

    @Transactional(readOnly = true)
    fun list(status: ShiftStatus?, category: Category?): List<ShiftResponse> {
        val shifts = when {
            status != null && category != null ->
                shiftRepository.findByStatusAndCategoryOrderByCreatedAtDesc(status, category)
            status != null ->
                shiftRepository.findByStatusOrderByCreatedAtDesc(status)
            category != null ->
                shiftRepository.findByCategoryOrderByCreatedAtDesc(category)
            else ->
                shiftRepository.findAllByOrderByCreatedAtDesc()
        }
        return shifts.map { it.toResponse() }
    }

    @Transactional(readOnly = true)
    fun getById(id: Long): ShiftResponse {
        val shift = shiftRepository.findById(id).orElseThrow { ShiftNotFoundException(id) }
        return shift.toResponse()
    }
}
